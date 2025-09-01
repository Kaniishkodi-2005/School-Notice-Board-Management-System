package com.examly.springapp.service;

import com.examly.springapp.model.Notice;
import com.examly.springapp.repository.NoticeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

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

    public Notice getNoticeById(Long id) {
        Optional<Notice> notice = noticeRepository.findById(id);
        if (notice.isPresent()) {
            return notice.get();
        } else {
            throw new RuntimeException("Notice not found with id " + id);
        }
    }

    public Notice updateNotice(Long id, Notice updatedNotice) {
        if (noticeRepository.existsById(id)) {
            updatedNotice.setId(id);
            return noticeRepository.save(updatedNotice);
        } else {
            throw new RuntimeException("Notice not found with id " + id);
        }
    }

    public void deleteNotice(Long id) {
        if (noticeRepository.existsById(id)) {
            noticeRepository.deleteById(id);
        } else {
            throw new RuntimeException("Notice not found with id " + id);
        }
    }
}
