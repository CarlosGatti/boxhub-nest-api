import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspScheduleMonthUnitIdYearMonthCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Int, {nullable:false})
    month!: number;
}
