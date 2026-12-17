import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberUpdateInput } from './csp-schedule-unit-member-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleUnitMemberArgs {

    @Field(() => CspScheduleUnitMemberUpdateInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateInput)
    data!: CspScheduleUnitMemberUpdateInput;

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;
}
