const SUPABASE_URL = "https://vvhkfszhanpeeejqpwsi.supabase.co";
const SUPABASE_KEY = "sb_publishable_NNVGlzZN4F1n2iA4oqXz7w_v03e51x_";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const form = document.getElementById("studentForm");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const { data, error } = await supabaseClient
        .from("students")
        .insert([
            {
                name: name,
                email: email,
                course: course
            }
        ]);

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert("Registration Successful!");
        form.reset();
    }
});