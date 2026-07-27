import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditRunCount {

    @Field(() => Int, {nullable:false})
    snapshots?: number;

    @Field(() => Int, {nullable:false})
    profiles?: number;

    @Field(() => Int, {nullable:false})
    schemaFields?: number;

    @Field(() => Int, {nullable:false})
    findings?: number;

    @Field(() => Int, {nullable:false})
    shares?: number;
}
