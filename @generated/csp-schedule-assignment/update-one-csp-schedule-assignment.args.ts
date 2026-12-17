import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentUpdateInput } from './csp-schedule-assignment-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleAssignmentArgs {

    @Field(() => CspScheduleAssignmentUpdateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateInput)
    data!: CspScheduleAssignmentUpdateInput;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;
}
