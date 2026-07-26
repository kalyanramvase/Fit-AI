package com.fitai.backend.dto;

import java.util.List;

public class ChatResponse {
    private String response;
    private String intent;
    private String conversationId;
    private List<String> usedContext;

    public ChatResponse() {}

    public ChatResponse(String response, String intent, String conversationId, List<String> usedContext) {
        this.response = response;
        this.intent = intent;
        this.conversationId = conversationId;
        this.usedContext = usedContext;
    }

    public String getResponse() {
        return response;
    }

    public void setResponse(String response) {
        this.response = response;
    }

    public String getIntent() {
        return intent;
    }

    public void setIntent(String intent) {
        this.intent = intent;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }

    public List<String> getUsedContext() {
        return usedContext;
    }

    public void setUsedContext(List<String> usedContext) {
        this.usedContext = usedContext;
    }
}
