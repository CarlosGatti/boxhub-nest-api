import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateInput } from './csp-schedule-unit-member-create.input';
import { CspScheduleUnitMemberUpdateInput } from './csp-schedule-unit-member-update.input';

@ArgsType()
export class UpsertOneCspScheduleUnitMemberArgs {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberCreateInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateInput)
    create!: CspScheduleUnitMemberCreateInput;

    @Field(() => CspScheduleUnitMemberUpdateInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateInput)
    update!: CspScheduleUnitMemberUpdateInput;
}
