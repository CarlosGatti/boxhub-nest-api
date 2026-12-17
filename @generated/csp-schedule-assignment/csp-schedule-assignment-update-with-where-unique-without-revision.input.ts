import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutRevisionInput } from './csp-schedule-assignment-update-without-revision.input';

@InputType()
export class CspScheduleAssignmentUpdateWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutRevisionInput)
    data!: CspScheduleAssignmentUpdateWithoutRevisionInput;
}
