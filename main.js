//タスクのデータを保持する配列
let tasks = [];

//タスク一覧を表示
function renderTasks() {
    //タスクリストの表示部分を取得
    const taskList = document.getElementById('task-list');
    //一旦リストを空にする
    taskList.innerHTML = '';

    tasks.forEach((task,index) => {
        //新しいリスト項目を作る
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <button onclick="deleteTask(${index})">削除</button>
        `;
        //作ったリスト項目を表示部分に追加
        taskList.appendChild(li);
    });
}

//新しいタスクを追加
document.getElementById('add-task').addEventListener('click',() => {
    //入力されたタスクを取得
    const title = document.getElementById('new-task').value.trim();
    //タスクが空白なら何もしない
    if (!title) return;
    //タスクを配列に追加
    tasks.push(title);
    //入力値をクリア
    document.getElementById('new-task').value = '';
    //入力値を再描画
    renderTasks();
});

//タスクを削除
function deleteTask(index) {
    //指定されたインデクスのタスクを削除
    tasks.splice(index,1);
    //リストを再描画
    renderTasks();
}

//初期化
renderTasks();