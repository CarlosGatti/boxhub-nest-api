import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceOrderByWithRelationInput } from './csp-schedule-absence-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAbsenceScalarFieldEnum } from './csp-schedule-absence-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleAbsenceOrThrowArgs {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;

    @Field(() => [CspScheduleAbsenceOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAbsenceOrderByWithRelationInput>;

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleAbsenceScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleAbsenceScalarFieldEnum>;
}
