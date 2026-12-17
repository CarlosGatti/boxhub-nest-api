import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleMonthCount {

    @Field(() => Int, {nullable:false})
    revisions?: number;
}
