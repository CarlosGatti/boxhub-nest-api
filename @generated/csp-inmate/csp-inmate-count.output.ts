import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspInmateCount {

    @Field(() => Int, {nullable:false})
    assignments?: number;

    @Field(() => Int, {nullable:false})
    temporaryStatus?: number;

    @Field(() => Int, {nullable:false})
    requests?: number;

    @Field(() => Int, {nullable:false})
    porterAssignments?: number;
}
