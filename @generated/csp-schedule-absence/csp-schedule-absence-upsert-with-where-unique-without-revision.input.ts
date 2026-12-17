import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceUpdateWithoutRevisionInput } from './csp-schedule-absence-update-without-revision.input';
import { CspScheduleAbsenceCreateWithoutRevisionInput } from './csp-schedule-absence-create-without-revision.input';

@InputType()
export class CspScheduleAbsenceUpsertWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateWithoutRevisionInput)
    update!: CspScheduleAbsenceUpdateWithoutRevisionInput;

    @Field(() => CspScheduleAbsenceCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateWithoutRevisionInput)
    create!: CspScheduleAbsenceCreateWithoutRevisionInput;
}
