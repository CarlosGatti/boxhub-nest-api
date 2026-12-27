import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput } from './csp-operations-facility-create-without-porter-work-calendars.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutPorterWorkCalendarsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput)
    create!: CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput;
}
