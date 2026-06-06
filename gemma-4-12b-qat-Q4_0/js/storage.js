const storage = {
    save: (data) => {
        localStorage.setItem('save_gemma_4_12b_qat_Q4_0', JSON.stringify(data));
    },
    load: () => {
        const data = localStorage.getItem('save_gemma_4_12b_qat_Q4_0');
        return data ? JSON.parse(data) : null;
    },
    autoSave: (data) => {
        setInterval(() => {
            storage.save(data);
            console.log('Game autosaved');
        }, 10000);
    }
};

export default storage;
