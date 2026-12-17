import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleShiftTemplateSumAggregate {

    @Field(() => Int, {nullable:true})
    sortOrder?: number;
}
