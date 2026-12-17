import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthOrderByWithRelationInput } from './csp-schedule-month-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleMonthScalarFieldEnum } from './csp-schedule-month-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleMonthOrThrowArgs {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;

    @Field(() => [CspScheduleMonthOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleMonthOrderByWithRelationInput>;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleMonthScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleMonthScalarFieldEnum>;
}
