document.addEventListener('DOMContentLoaded', () => {
    let taskInput = document.getElementById('taskInput');
    let addButton = document.getElementById('addButton');
    let taskList = document.getElementById('taskList');
    let STORAGE_KEY = 'todoTasks'; // مفتاح التخزين في localStorage

    // --- وظيفة إنشاء عنصر مهمة (مع فصل المنطق) ---
    function createTaskElement(taskText, isCompleted = false) {
        let listItem = document.createElement('li');
        listItem.classList.add('task-item');
        if (isCompleted) {
            listItem.classList.add('completed');
        }

        let taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        let deleteButton = document.createElement('button');
        deleteButton.textContent = 'حذف';
        deleteButton.classList.add('delete-btn');

        // إضافة مستمعي الأحداث
        taskSpan.addEventListener('click', () => {
            listItem.classList.toggle('completed');
            saveTasksToLocalStorage(); // حفظ التغيير فوراً
        });

        deleteButton.addEventListener('click', () => {
            taskList.removeChild(listItem);
            saveTasksToLocalStorage(); // حفظ التغيير فوراً بعد الحذف
        });

        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteButton);

        return listItem;
    }

    // --- وظيفة لإضافة مهمة جديدة من الإدخال ---
    function addTask() {
        let taskText = taskInput.value.trim();

        if (taskText === '') {
            alert("الرجاء إدخال مهمة.");
            return;
        }

        let newTaskElement = createTaskElement(taskText);
        taskList.appendChild(newTaskElement);

        saveTasksToLocalStorage(); // حفظ المهمة الجديدة

        taskInput.value = '';
        taskInput.focus();
    }

    // --- وظيفة حفظ المهام في localStorage ---
    function saveTasksToLocalStorage() {
        let tasks = [];
        // المرور على كل عنصر في القائمة
        document.querySelectorAll('.task-item').forEach(item => {
            tasks.push({
                text: item.querySelector('span').textContent,
                completed: item.classList.contains('completed')
            });
        });
        // تحويل مصفوفة الكائنات إلى سلسلة نصية (JSON string) وحفظها
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    // --- وظيفة تحميل المهام من localStorage عند بدء التشغيل ---
    function loadTasksFromLocalStorage() {
        let storedTasks = localStorage.getItem(STORAGE_KEY);
        if (storedTasks) {
            // تحويل السلسلة النصية (JSON string) إلى مصفوفة كائنات
            let tasks = JSON.parse(storedTasks);
            tasks.forEach(task => {
                let taskElement = createTaskElement(task.text, task.completed);
                taskList.appendChild(taskElement);
            });
        }
    }

    // --- تهيئة التطبيق ---
    
    // ربط زر "إضافة" بالوظيفة
    addButton.addEventListener('click', addTask);

    // السماح بإضافة المهمة عند الضغط على زر Enter
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // تحميل المهام عند تحميل الصفحة لأول مرة
    loadTasksFromLocalStorage();
});