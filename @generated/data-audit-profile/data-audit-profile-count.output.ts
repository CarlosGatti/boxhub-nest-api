import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditProfileCount {

    @Field(() => Int, {nullable:false})
    findings?: number;
}
