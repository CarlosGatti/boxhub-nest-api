import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput } from './csp-operations-facility-create-without-porter-work-calendars.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPorterWorkCalendarsInput } from './csp-operations-facility-create-or-connect-without-porter-work-calendars.input';
import { CspOperationsFacilityUpsertWithoutPorterWorkCalendarsInput } from './csp-operations-facility-upsert-without-porter-work-calendars.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutPorterWorkCalendarsInput } from './csp-operations-facility-update-to-one-with-where-without-porter-work-calendars.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutPorterWorkCalendarsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput)
    create?: CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPorterWorkCalendarsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPorterWorkCalendarsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPorterWorkCalendarsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutPorterWorkCalendarsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutPorterWorkCalendarsInput)
    upsert?: CspOperationsFacilityUpsertWithoutPorterWorkCalendarsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterWorkCalendarsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterWorkCalendarsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutPorterWorkCalendarsInput;
}
