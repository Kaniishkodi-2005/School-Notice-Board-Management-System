import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NoticeService from '../services/NoticeService';

const EditNotice = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState({
    noticeTitle: '',
    noticeContent: '',
    noticeDate: '',
    noticeCategory: ''
  });

  useEffect(() => {
    fetchNotice();
  }, [id]);

  const fetchNotice = async () => {
    try {
      const response = await NoticeService.getNoticeById(id);
      setNotice(response.data);
    } catch (error) {
      console.error('Error fetching notice:', error);
    }
  };

  const handleChange = (e) => {
    setNotice({
      ...notice,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await NoticeService.updateNotice(id, notice);
      navigate('/view');
    } catch (error) {
      console.error('Error updating notice:', error);
    }
  };

  return (
    <div>
      <h2>Edit Notice</h2>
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
        <button type="submit">Update Notice</button>
      </form>
    </div>
  );
};

export default EditNotice;