import { useRef, useState } from 'react';
import './UncontrolledForm.css';

function UncontrolledForm() {
    const usernameRef = useRef(null);
    const emailRef = useRef(null);
    const countryRef = useRef(null);
    const messageRef = useRef(null);
    const agreeToTermsRef = useRef(null);

    const [submittedData, setSubmittedData] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            username: usernameRef.current.value,
            email: emailRef.current.value,
            country: countryRef.current.value,
            message: messageRef.current.value,
            agreeToTerms: agreeToTermsRef.current.checked
        };

        setSubmittedData(formData);
        console.log('Дані форми (Uncontrolled):', formData);
    };

    const handleReset = () => {
        usernameRef.current.value = '';
        emailRef.current.value = '';
        countryRef.current.value = '';
        messageRef.current.value = '';
        agreeToTermsRef.current.checked = false;
        setSubmittedData(null);
    };

    const handleFocusUsername = () => {
        usernameRef.current.focus();
    };

    return (
        <div className="uncontrolled-form-container">
            <h2>Неконтрольована Форма (Uncontrolled Form)</h2>
            <p className="form-description">
                Використовує refs замість state для доступу до значень
            </p>

            <form onSubmit={handleSubmit} className="uncontrolled-form">
                <div className="form-group">
                    <label htmlFor="username">Ім'я користувача:</label>
                    <input
                        type="text"
                        id="username"
                        ref={usernameRef}
                        placeholder="Введіть ваше ім'я"
                        defaultValue=""
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        ref={emailRef}
                        placeholder="example@email.com"
                        defaultValue=""
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="country">Країна:</label>
                    <select
                        id="country"
                        ref={countryRef}
                        defaultValue=""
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
                        ref={messageRef}
                        placeholder="Введіть ваше повідомлення"
                        defaultValue=""
                        rows="4"
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            ref={agreeToTermsRef}
                            defaultChecked={false}
                        />
                        Я погоджуюсь з умовами використання
                    </label>
                </div>

                <div className="form-buttons">
                    <button type="submit" className="submit-btn">
                        Відправити
                    </button>
                    <button type="button" onClick={handleReset} className="reset-btn">
                        Очистити
                    </button>
                    <button type="button" onClick={handleFocusUsername} className="focus-btn">
                        Фокус на ім'я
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

export default UncontrolledForm;
