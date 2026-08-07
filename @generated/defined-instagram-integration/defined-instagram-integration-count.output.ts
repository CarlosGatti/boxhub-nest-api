import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramIntegrationCount {

    @Field(() => Int, {nullable:false})
    media?: number;
}
