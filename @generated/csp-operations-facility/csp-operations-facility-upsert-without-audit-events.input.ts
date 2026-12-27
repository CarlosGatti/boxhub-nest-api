import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutAuditEventsInput } from './csp-operations-facility-update-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutAuditEventsInput } from './csp-operations-facility-create-without-audit-events.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutAuditEventsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutAuditEventsInput)
    update!: CspOperationsFacilityUpdateWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityCreateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutAuditEventsInput)
    create!: CspOperationsFacilityCreateWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
