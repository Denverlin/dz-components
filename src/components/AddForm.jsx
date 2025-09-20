import Search from "./Search.jsx";
import Button from "./Button.jsx";


function AddForm({setData, data}) {


    function addItem(e) {
        e.preventDefault()
        console.log(data)
        console.log(...data)
        const formData = new FormData(e.target)
        e.target.reset();
        const formProps = Object.fromEntries(formData)


        data.push(
            {
                id: Math.max(...data.map(item => item.id)) + 1,
                title: formProps.title
            }
        )
        setData([...data]);

    }

    return (
        <form onSubmit={addItem}>
            <Search name='title' placeholder='Введите название'/>
            <Button text='Добавить'/>
        </form>
    );
}

export default AddForm;