import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateInput } from './csp-schedule-absence-create.input';
import { CspScheduleAbsenceUpdateInput } from './csp-schedule-absence-update.input';

@ArgsType()
export class UpsertOneCspScheduleAbsenceArgs {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceCreateInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateInput)
    create!: CspScheduleAbsenceCreateInput;

    @Field(() => CspScheduleAbsenceUpdateInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateInput)
    update!: CspScheduleAbsenceUpdateInput;
}
