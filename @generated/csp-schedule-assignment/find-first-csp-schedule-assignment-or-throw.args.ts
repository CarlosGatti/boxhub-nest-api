import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentOrderByWithRelationInput } from './csp-schedule-assignment-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAssignmentScalarFieldEnum } from './csp-schedule-assignment-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleAssignmentOrThrowArgs {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;

    @Field(() => [CspScheduleAssignmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAssignmentOrderByWithRelationInput>;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleAssignmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleAssignmentScalarFieldEnum>;
}
