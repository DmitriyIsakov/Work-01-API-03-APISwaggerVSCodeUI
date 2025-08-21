import express from 'express';
import swaggerUI from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';

const PORT ='8080';

const app = express();

// Serve Swagger UI
const swaggerAPIDesc = swaggerJsDoc({
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: 'Swagger toy',
            version: '1.0.0' 
        },
         servers: [
          {
             url: 'http://localhost:'+ PORT,
             description: 'Development server',
         },
        ],
    },

    apis: ['index.js'],
});




/**
*   @swagger 
*      components:
*        schemas:
*          Toy:
*            type: object
*            required: 
*              - name 
*              - status
*            properties:
*              toy_id:
*                type: string
*                example: e116a252-608b-4917-a648-d738244a7c8c
*              name:
*                type: string
*                example: train 
*              status:
*                type: string
*                enum:
*                  - new
*                  - old 
*                  - broken
*                description: состояние игрушки 
*              create_at:
*                type: string
*                format: 2022-07-01T15:00:00+01
*          Toys:
*            type: array 
*            items: 
*              $ref: '#/components/schemas/Toy'
*          Error:
*            type: object
*            required: 
*              - code 
*              - message 
*            properties:
*              code:
*                type: integer
*              message:
*                type: string 
*/



/**
*   @swagger 
*   /getAllToys:
*    get:
*      summary: метод получения списка игрушек
*      tags:
*        - Toys
*      responses:
*        '200':
*          description: успешный ответ от сервера 
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Toys'
*        'default':
*          description:  Все нестандартное
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Error'  
*/
app.get('/getAllToys'), (req,res)=>{
    res.send([
        {
            name: 'test'
        }
    ])
};

/**
*   @swagger 
*   /createToy:
*    post:
*      summary: метод создания игрушки 
*      tags:
*        - Toys 
*      operationId: createToy
*      requestBody:
*        required: true
*        content: 
*          application/json:
*            schema:
*              $ref: "#/components/schemas/Toy"
*      responses:
*        '200':
*          description: успешный ответ с созданием игрушки
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Toys'
*        'default':
*          description:  Все нестандартное
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Error'     
*/
app.post('/createToy', (req,res)=>{
    res.status(201).send('create toy');
});


/**
* @swagger 
*  /toys/{toy_id}:   
*    get:
*      summary: метод получения игрушки
*      tags:
*        - Toys
*      operationId: getToyById
*      parameters: 
*        - name: toy_id
*          in: query
*          required: true 
*          description: идентификатор игрушки 
*          schema:
*            type: string 
*          example: e116a252-608b-4917-a648-d738244a7c8c
*      responses:
*        '200':
*          description: успешный ответ от сервера 
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Toy'
*        'default':
*          description:  Все нестандартное
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Error'  
*/
app.get('/getToyById'), (req,res)=>{
    res.send([
        {
            name: 'test'
        }
    ])
};


/**
*   @swagger 
*   /deleteToyById:
*    delete: 
*      summary: метод Удаления игрушки
*      tags:
*        - Toys 
*      operationId: deleteToyById
*      parameters: 
*        - name: toy_id
*          in: query
*          required: true 
*          description: идентификатор игрушки 
*          schema:
*            type: string 
*          example: e116a252-608b-4917-a648-d738244a7c8c    
*      responses:
*        '200':
*          description: успешный удаление игрушки 
*          content: 
*            application/json: {}
*        'default':
*          description:  Все нестандартное
*          content: 
*            application/json:
*              schema:
*                $ref: '#/components/schemas/Error'    
*/
app.delete('/deleteToyById', (req,res)=>{
    res.status(201).send('deleteToyById toy');
});


app.use('/swagger', swaggerUI.serve , swaggerUI.setup(swaggerAPIDesc));

app.listen(PORT, () => {
  console.log('server is started on '+ PORT);
});



