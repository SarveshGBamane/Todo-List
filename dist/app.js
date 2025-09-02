let ip = document.getElementById('ip');
let add = document.getElementById('add');
let op = document.getElementById('ul');

add.addEventListener('click', () => {
    if (ip.value.trim() != '') {
        let li = document.createElement('li');
        li.classList.add("flex", "items-center", "justify-between", "gap-4", "p-3", "my-2", "bg-amber-100", "rounded-lg", "shadow");

        let text = document.createElement('p');
        text.textContent = ip.value;
        text.classList.add("font-semibold", "text-gray-800", "w-[200px]", "truncate");

        text.setAttribute("title", ip.value);


        // delete task logic
        let del_btn = document.createElement('button');
        del_btn.textContent = "Delete";
        del_btn.classList.add("px-3", "py-1", "bg-red-500", "text-white", "rounded-md", "hover:bg-red-600");

        del_btn.addEventListener('click', () => {
            li.remove();
        });

        // update task logic
        let update_btn = document.createElement('button');
        update_btn.textContent = 'Update';
        update_btn.classList.add("px-3", "py-1", "bg-blue-500", "text-white", "rounded-md", "hover:bg-blue-600");

        update_btn.addEventListener('click', () => {
            let new_task = prompt("Update your task:", text.textContent);
            if (new_task && new_task.trim() != '') {
                text.textContent = new_task;
            }
        });

        let wrapBtn = document.createElement('div');
        wrapBtn.classList.add("flex" ,"gap-3")
        
        
        wrapBtn.appendChild(update_btn);
        wrapBtn.appendChild(del_btn);


        // append to li
        li.appendChild(text);
        li.appendChild(wrapBtn)


        

        // append li to ul
        op.appendChild(li); 

        ip.value = '';
    } else {
        alert("Please enter the task");
    }
});

