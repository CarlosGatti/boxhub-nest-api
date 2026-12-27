import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateManyFacilityInput } from './csp-operations-audit-event-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspOperationsAuditEventCreateManyFacilityInputEnvelope {

    @Field(() => [CspOperationsAuditEventCreateManyFacilityInput], {nullable:false})
    @Type(() => CspOperationsAuditEventCreateManyFacilityInput)
    data!: Array<CspOperationsAuditEventCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
