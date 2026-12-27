import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput } from './csp-operations-facility-update-without-porter-work-calendars.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput } from './csp-operations-facility-create-without-porter-work-calendars.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutPorterWorkCalendarsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput)
    update!: CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput;

    @Field(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput)
    create!: CspOperationsFacilityCreateWithoutPorterWorkCalendarsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
