import React, { useState } from 'react';
import NoticeService from '../services/NoticeService';

const AddNotice = () => {
  const [notice, setNotice] = useState({
    noticeTitle: '',
    noticeContent: '',
    noticeDate: '',
    noticeCategory: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setNotice({
      ...notice,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await NoticeService.addNotice(notice);
      setMessage('Notice added successfully!');
      setNotice({
        noticeTitle: '',
        noticeContent: '',
        noticeDate: '',
        noticeCategory: ''
      });
    } catch (error) {
      setMessage('Failed to add notice.');
    }
  };

  return (
    <div>
      <h2>Add Notice</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="noticeTitle"
          placeholder="Notice Title"
          value={notice.noticeTitle}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="noticeDate"
          value={notice.noticeDate}
          onChange={handleChange}
          required
        />
        <textarea
          name="noticeContent"
          placeholder="Notice Description"
          value={notice.noticeContent}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="noticeCategory"
          placeholder="Notice Category"
          value={notice.noticeCategory}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Notice</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddNotice;