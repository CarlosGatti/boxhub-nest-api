import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutRevisionInput } from './csp-schedule-assignment-create-without-revision.input';

@InputType()
export class CspScheduleAssignmentCreateOrConnectWithoutRevisionInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutRevisionInput)
    create!: CspScheduleAssignmentCreateWithoutRevisionInput;
}
