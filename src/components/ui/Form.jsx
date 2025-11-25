const Form = ({children}) => {
    return (
            <form
                className="rounded-lg bg-white p-5"
                onSubmit={(e) => e.preventDefault()}
            >
                <label className="w-full text-red-900">
                    First Name
                    <input
                        type="text"
                        name="firstname"
                        placeholder="Your name.."
                        className="w-full p-3 border border-white rounded-lg box-border mt-1.5 mb-4 resize-y"
                    />
                </label>

                <label className="w-full text-red-900">
                    Last Name
                    <input
                        type="text"
                        name="lastname"
                        placeholder="Your last name.."
                        className="w-full p-3 border border-white rounded-lg box-border mt-1.5 mb-4 resize-y"
                    />
                </label>

                <label className="w-full text-red-900">
                    Planet
                    <select
                        name="planet"
                        className="w-full p-3 border border-white rounded-lg box-border mt-1.5 mb-4 resize-y"
                    >
                        {children.map((item) => (
                            <option value={item} key={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="w-full text-red-900">
                    Subject
                    <textarea
                        name="subject"
                        placeholder="Write something.."
                        className="w-full p-3 border border-white rounded-lg box-border mt-1.5 mb-4 resize-y h-[200px]"
                    ></textarea>
                </label>

                <button
                    type="submit"
                    className="bg-blue-400 text-white py-3 px-5 rounded-lg cursor-pointer hover:bg-blue-950"
                >
                    Submit
                </button>
            </form>
    )
}

export default Form;