import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateInput } from './csp-schedule-assignment-create.input';
import { CspScheduleAssignmentUpdateInput } from './csp-schedule-assignment-update.input';

@ArgsType()
export class UpsertOneCspScheduleAssignmentArgs {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateInput)
    create!: CspScheduleAssignmentCreateInput;

    @Field(() => CspScheduleAssignmentUpdateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateInput)
    update!: CspScheduleAssignmentUpdateInput;
}
