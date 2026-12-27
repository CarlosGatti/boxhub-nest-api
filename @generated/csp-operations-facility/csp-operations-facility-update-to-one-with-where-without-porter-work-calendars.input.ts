import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput } from './csp-operations-facility-update-without-porter-work-calendars.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutPorterWorkCalendarsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput)
    data!: CspOperationsFacilityUpdateWithoutPorterWorkCalendarsInput;
}
