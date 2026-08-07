import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientWhereInput } from './defined-client-where.input';

@InputType()
export class DefinedClientListRelationFilter {

    @Field(() => DefinedClientWhereInput, {nullable:true})
    every?: DefinedClientWhereInput;

    @Field(() => DefinedClientWhereInput, {nullable:true})
    some?: DefinedClientWhereInput;

    @Field(() => DefinedClientWhereInput, {nullable:true})
    none?: DefinedClientWhereInput;
}
