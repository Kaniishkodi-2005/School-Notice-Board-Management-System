import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NoticeService from '../services/NoticeService';

const ViewNotice = () => {
  const [notices, setNotices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await NoticeService.getAllNotices();
      setNotices(response.data);
    } catch (error) {
      console.error('Error fetching notices:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await NoticeService.deleteNotice(id);
      fetchNotices();
    } catch (error) {
      console.error('Error deleting notice:', error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  if (notices.length === 0) {
    return <div>No notices available</div>;
  }

  return (
    <div>
      <h2>View Notices</h2>
      <table>
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Notice Title</th>
            <th>Notice Date</th>
            <th>Notice Description</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {notices.map((notice, index) => (
            <tr key={notice.noticeId}>
              <td>{index + 1}</td>
              <td>{notice.noticeTitle}</td>
              <td>{notice.noticeDate}</td>
              <td>{notice.noticeContent}</td>
              <td>{notice.noticeCategory}</td>
              <td>
                <button onClick={() => handleEdit(notice.noticeId)}>Edit</button>
                <button onClick={() => handleDelete(notice.noticeId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewNotice;