import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/notices';

class NoticeService {
  addNotice(notice) {
    return axios.post(`${API_BASE_URL}/add`, notice);
  }

  getAllNotices() {
    return axios.get(`${API_BASE_URL}/all`);
  }

  getNoticeById(id) {
    return axios.get(`${API_BASE_URL}/${id}`);
  }

  updateNotice(id, notice) {
    return axios.put(`${API_BASE_URL}/update/${id}`, notice);
  }

  deleteNotice(id) {
    return axios.delete(`${API_BASE_URL}/delete/${id}`);
  }
}

const noticeService = new NoticeService();
export default noticeService;