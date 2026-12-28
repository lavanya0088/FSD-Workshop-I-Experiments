import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const students = [
    { id: '1', name: 'Aarav', age: 20, branch: 'CSE' },
    { id: '2', name: 'Diya', age: 21, branch: 'IT' }
];

const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
        branch: String
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }
`);

const root = {
    students: () => students,
    student: ({ id }) => students.find(student => student.id === id)
};

const app = express();

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`GraphQL Server running at http://localhost:${PORT}/graphql`);
});