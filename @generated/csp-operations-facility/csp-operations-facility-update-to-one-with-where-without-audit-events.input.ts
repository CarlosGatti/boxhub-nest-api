import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutAuditEventsInput } from './csp-operations-facility-update-without-audit-events.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutAuditEventsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutAuditEventsInput)
    data!: CspOperationsFacilityUpdateWithoutAuditEventsInput;
}
