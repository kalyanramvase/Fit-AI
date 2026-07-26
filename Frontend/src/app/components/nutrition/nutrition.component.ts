import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { DietService, MacroNutrients } from '../../services/diet.service';

@Component({
  selector: 'app-nutrition',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './nutrition.component.html',
  styleUrl: './nutrition.component.css'
})
export class NutritionComponent implements OnInit {
  macros: MacroNutrients | null = null;
  isLoading = false;
  agentResponse: string | null = null;
  
  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      { data: [30, 50, 20], backgroundColor: ['#3b82f6', '#14b8a6', '#ec4899'] }
    ]
  };
  public doughnutChartType: 'doughnut' = 'doughnut';

  constructor(private dietService: DietService) {}

  ngOnInit() {
    this.dietService.getDailyMacros().subscribe(data => {
      this.macros = data;
      this.doughnutChartData.datasets[0].data = [data.protein, data.carbs, data.fat];
    });
  }

  runAgentAnalysis() {
    this.isLoading = true;
    this.agentResponse = null;
    
    // Simulate LangChain Dietitian Agent Processing
    setTimeout(() => {
      this.isLoading = false;
      this.agentResponse = `<strong>Analysis Complete:</strong><br/>
        Your protein intake is slightly below the target for muscle synthesis based on your latest workout. 
        <br/><br/>
        <em>Recommendation:</em> Add 30g of protein to your dinner (e.g., 4oz chicken breast or a plant-based alternative) to hit optimal macro ranges.`;
    }, 2000);
  }
}
