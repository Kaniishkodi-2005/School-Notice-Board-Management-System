package com.examly.springapp.service;

import com.examly.springapp.model.Notice;
import com.examly.springapp.repository.NoticeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoticeService {

    @Autowired
    private NoticeRepository noticeRepository;
                
    public List<Notice> getAllNotices() {
        return noticeRepository.findAll();
    }
    
    public Notice addNotice(Notice notice) {
        return noticeRepository.save(notice);
    }

    public void deleteNotice(Long id) {
        if (noticeRepository.existsById((long) id))
         {
            noticeRepository.deleteById((long) id);
        } 
        else 
        {
            throw new RuntimeException("Notice not found with id " + id);
        }
}
}
