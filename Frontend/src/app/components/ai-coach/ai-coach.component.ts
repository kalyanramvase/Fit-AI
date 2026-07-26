import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserProfileService } from '../../services/user-profile.service';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../config/api.config';

interface ChatMessage {
  id: string;
  sender: 'user' | 'workout-agent' | 'dietician-agent';
  text: string;
  timestamp: Date;
}

@Component({
  selector: 'app-ai-coach',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-coach.component.html',
  styleUrl: './ai-coach.component.css'
})
export class AiCoachComponent {
  activeAgent: 'workout' | 'dietician' = 'workout';
  messages: ChatMessage[] = [];
  userInput = '';
  isTyping = false;
  conversationId: string | null = null;

  quickPrompts = [
    'Adjust my plan', 'Why am I sore?', 'Recovery diet', 'Change my workout',
    'More protein ideas', 'Pre-workout meal', 'Rest day advice', 'Improve endurance'
  ];

  private workoutResponses: Record<string, string> = {
    'adjust my plan': 'I\'ve analyzed your recent performance data. Based on your training load, I recommend reducing volume by 10% this week and focusing on compound movements. Your recovery metrics show some fatigue accumulation. Want me to generate a deload plan?',
    'why am i sore': 'Muscle soreness (DOMS) typically peaks 24-48 hours after training. Based on your last workout targeting Chest, the bench press and dips likely caused the most microtrauma. I recommend light stretching, foam rolling, and ensuring you\'re getting 7+ hours of sleep. Your protein intake should be at least 1.6g/kg body weight to support recovery.',
    'change my workout': 'Sure! I can adjust your workout based on your goals. Would you like me to: 1) Switch to a different muscle group, 2) Modify the intensity (more/less volume), or 3) Create a completely new training split? Let me know your preference.',
    'rest day advice': 'On rest days, focus on: 1) Active recovery like light walking or yoga, 2) Stretching for 15-20 minutes, 3) Proper nutrition — don\'t reduce calories significantly, 4) Hydration — aim for 3L of water, 5) Sleep — try to get 8+ hours. Your body grows during rest, not during training!',
    'improve endurance': 'To improve endurance for your sport, I recommend: 1) Add 2-3 cardio sessions per week (mix of LISS and HIIT), 2) Include circuit training with shorter rest periods, 3) Progressive overload on cardio duration, 4) Ensure adequate carbohydrate intake. Shall I generate an endurance-focused plan?',
    'default': 'Great question! Based on your current training profile and fitness level, I\'d recommend staying consistent with your current plan. Your strength metrics are improving steadily. Focus on progressive overload — add 2.5kg to your main lifts each week. Make sure you\'re hitting your protein targets and getting adequate sleep.'
  };

  private dietResponses: Record<string, string> = {
    'recovery diet': 'For recovery, I recommend an anti-inflammatory diet rich in: 🐟 Omega-3 fatty acids (salmon, sardines), 🫚 Turmeric and ginger, 🫐 Berries and cherries (anthocyanins), 🥬 Leafy greens, 🍵 Green tea. I\'ve prepared a recovery meal plan. Want me to switch your current plan to recovery mode?',
    'more protein ideas': 'Here are high-protein options to boost your intake:\n• Greek yogurt with nuts (22g protein)\n• Chicken breast wrap (35g protein)\n• Lentil soup with bread (18g protein)\n• Protein smoothie with banana (30g protein)\n• Cottage cheese with fruits (14g protein)\nYou need approximately 130g protein daily based on your weight. Currently averaging 75% adherence.',
    'pre-workout meal': 'Eat 60-90 minutes before training. Best options:\n🍌 Banana + peanut butter toast (fast-digesting carbs + healthy fats)\n🥣 Oatmeal with honey and berries\n🥤 Protein shake with a small banana\nAvoid high-fiber and high-fat foods close to training as they slow digestion. Aim for 30-40g carbs and 15-20g protein pre-workout.',
    'default': 'Based on your current nutrition data, you\'re hitting about 80% of your calorie target. I suggest: 1) Adding a protein-rich snack between lunch and dinner, 2) Including more complex carbs in your breakfast, 3) Staying hydrated — you\'re averaging 8 glasses, but aim for 12. Your macro split looks good overall!'
  };

  constructor(
    private userProfile: UserProfileService,
    private http: HttpClient
  ) {
    this.addAgentMessage('workout-agent', 'Welcome! I\'m your AI Workout Agent. I can help you with training plans, exercise modifications, pain management, and performance optimization. How can I help today?');
  }

  sendMessage(): void {
    if (!this.userInput.trim()) return;
    const text = this.userInput.trim();
    this.addUserMessage(text);
    this.userInput = '';
    this.simulateResponse(text);
  }

  sendQuickPrompt(prompt: string): void {
    this.addUserMessage(prompt);
    this.simulateResponse(prompt);
  }

  private addUserMessage(text: string): void {
    this.messages.push({ id: 'm-' + Date.now(), sender: 'user', text, timestamp: new Date() });
  }

  private addAgentMessage(sender: 'workout-agent' | 'dietician-agent', text: string): void {
    this.messages.push({ id: 'm-' + Date.now(), sender, text, timestamp: new Date() });
  }

  private simulateResponse(input: string): void {
    this.isTyping = true;
    
    const requestPayload = {
      message: input,
      conversationId: this.conversationId
    };

    this.http.post<any>(`${API_BASE_URL}/v1/chat`, requestPayload).subscribe({
      next: (res) => {
        this.isTyping = false;
        if (res) {
          const sender = this.activeAgent === 'workout' ? 'workout-agent' : 'dietician-agent';
          this.addAgentMessage(sender, res.response || 'I am sorry, I am having trouble understanding that right now.');
          if (res.conversationId) {
            this.conversationId = res.conversationId;
          }
        }
      },
      error: () => {
        this.isTyping = false;
        // Fallback to offline mock response in case of backend failure
        const key = input.toLowerCase();
        const responses = this.activeAgent === 'workout' ? this.workoutResponses : this.dietResponses;
        const matchKey = Object.keys(responses).find(k => key.includes(k));
        const response = responses[matchKey || 'default'];
        const sender = this.activeAgent === 'workout' ? 'workout-agent' : 'dietician-agent';
        this.addAgentMessage(sender, response);
      }
    });
  }
}
