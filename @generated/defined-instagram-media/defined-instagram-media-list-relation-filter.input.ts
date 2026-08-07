import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';

@InputType()
export class DefinedInstagramMediaListRelationFilter {

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    every?: DefinedInstagramMediaWhereInput;

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    some?: DefinedInstagramMediaWhereInput;

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    none?: DefinedInstagramMediaWhereInput;
}
