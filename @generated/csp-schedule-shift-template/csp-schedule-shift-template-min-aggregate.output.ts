import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleShiftTemplateMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => String, {nullable:true})
    code?: string;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => String, {nullable:true})
    startTimeLocal?: string;

    @Field(() => String, {nullable:true})
    endTimeLocal?: string;

    @Field(() => Boolean, {nullable:true})
    crossesMidnight?: boolean;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;
}
