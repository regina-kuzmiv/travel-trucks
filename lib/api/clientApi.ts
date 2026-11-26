import nextServer from "./api";

export type BookCamperProps = {
  name: string;
  email: string;
};

export async function bookCamper(newBook: BookCamperProps) {
  const response = await nextServer.post("/booking", {
    name: newBook.name,
    email: newBook.email,
  });
  return response.data;
}

// export async function bookCamper(newBook: BookCamperProps) {
//   const response = await nextServer.post<Note>("/booking", {
//     name: newBook.name,
//     email: newBook.email,
//   });
//   return response.data;
// }

// потрібно задати який тип даних буле приходити у відповідб, тобто замінити тип Note
