import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateWithoutRevisionInput } from './csp-schedule-absence-create-without-revision.input';

@InputType()
export class CspScheduleAbsenceCreateOrConnectWithoutRevisionInput {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateWithoutRevisionInput)
    create!: CspScheduleAbsenceCreateWithoutRevisionInput;
}
