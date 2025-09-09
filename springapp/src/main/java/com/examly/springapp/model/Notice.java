package com.examly.springapp.model;

import javax.persistence.*;


@Entity
@Table(name = "notice")
public class Notice {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "notice_id")
    private Long noticeId;
    
    @Column(name = "notice_title")
    private String noticeTitle;
    
    @Column(name = "notice_content")
    private String noticeContent;
    
    @Column(name = "notice_date")
    private String noticeDate;
    
    @Column(name = "notice_category")
    private String noticeCategory;

    public Notice() {
    }

    public Notice(Long noticeId, String noticeTitle, String noticeContent, String noticeDate, String noticeCategory) {
        this.noticeId = noticeId;
        this.noticeTitle = noticeTitle;
        this.noticeContent = noticeContent;
        this.noticeDate = noticeDate;
        this.noticeCategory = noticeCategory;
    }

    public Long getNoticeId() {
        return noticeId;
    }

    public void setNoticeId(Long noticeId) {
        this.noticeId = noticeId;
    }

    public Long getId() {
        return noticeId;
    }

    public void setId(Long id) {
        this.noticeId = id;
    }

    public String getNoticeTitle() {
        return noticeTitle;
    }

    public void setNoticeTitle(String noticeTitle) {
        this.noticeTitle = noticeTitle;
    }

    public String getNoticeContent() {
        return noticeContent;
    }

    public void setNoticeContent(String noticeContent) {
        this.noticeContent = noticeContent;
    }

    public String getNoticeDate() {
        return noticeDate;
    }

    public void setNoticeDate(String noticeDate) {
        this.noticeDate = noticeDate;
    }

    public String getNoticeCategory() {
        return noticeCategory;
    }

    public void setNoticeCategory(String noticeCategory) {
        this.noticeCategory = noticeCategory;
    }
}