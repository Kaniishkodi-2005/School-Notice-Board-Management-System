package com.examly.springapp.controller;

import com.examly.springapp.model.Notice;
import com.examly.springapp.service.NoticeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notices")
public class NoticeController {

    @Autowired
    private NoticeService noticeService;

    @PostMapping("/add")
    public ResponseEntity<Notice> addNotice(@RequestBody Notice notice) {
       return new ResponseEntity<>(noticeService.addNotice(notice), HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Notice>> getAllNotices() {
        return new ResponseEntity<>(noticeService.getAllNotices(), HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long id) {
        try {
            noticeService.deleteNotice(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}

