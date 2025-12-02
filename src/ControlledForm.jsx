import { useState } from 'react';
import './ControlledForm.css';

function ControlledForm() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        agreeToTerms: false,
        country: '',
        message: ''
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedData(formData);
        console.log('Дані форми:', formData);
    };

    const handleReset = () => {
        setFormData({
            username: '',
            email: '',
            agreeToTerms: false,
            country: '',
            message: ''
        });
        setSubmittedData(null);
    };

    return (
        <div className="controlled-form-container">
            <h2>Контрольована Форма (Controlled Form)</h2>

            <form onSubmit={handleSubmit} className="controlled-form">
                <div className="form-group">
                    <label htmlFor="username">Ім'я користувача:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Введіть ваше ім'я"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="example@email.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="country">Країна:</label>
                    <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                    >
                        <option value="">Оберіть країну</option>
                        <option value="ukraine">Україна</option>
                        <option value="poland">Польща</option>
                        <option value="germany">Німеччина</option>
                        <option value="usa">США</option>
                        <option value="uk">Великобританія</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="message">Повідомлення:</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Введіть ваше повідомлення"
                        rows="4"
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            name="agreeToTerms"
                            checked={formData.agreeToTerms}
                            onChange={handleInputChange}
                        />
                        Я погоджуюсь з умовами використання
                    </label>
                </div>

                <div className="form-buttons">
                    <button type="submit" className="submit-btn" disabled={!formData.agreeToTerms}>
                        Відправити
                    </button>
                    <button type="button" onClick={handleReset} className="reset-btn">
                        Очистити
                    </button>
                </div>
            </form>

            {submittedData && (
                <div className="submitted-data">
                    <h3>Відправлені дані:</h3>
                    <ul>
                        <li><strong>Ім'я:</strong> {submittedData.username}</li>
                        <li><strong>Email:</strong> {submittedData.email}</li>
                        <li><strong>Країна:</strong> {submittedData.country}</li>
                        <li><strong>Повідомлення:</strong> {submittedData.message || 'Не вказано'}</li>
                        <li><strong>Умови прийняті:</strong> {submittedData.agreeToTerms ? 'Так' : 'Ні'}</li>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default ControlledForm;
