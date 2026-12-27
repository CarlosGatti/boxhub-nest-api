import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateWithoutFacilityInput } from './csp-operations-audit-event-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateOrConnectWithoutFacilityInput } from './csp-operations-audit-event-create-or-connect-without-facility.input';
import { CspOperationsAuditEventCreateManyFacilityInputEnvelope } from './csp-operations-audit-event-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';

@InputType()
export class CspOperationsAuditEventUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspOperationsAuditEventCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateWithoutFacilityInput)
    create?: Array<CspOperationsAuditEventCreateWithoutFacilityInput>;

    @Field(() => [CspOperationsAuditEventCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspOperationsAuditEventCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspOperationsAuditEventCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspOperationsAuditEventCreateManyFacilityInputEnvelope)
    createMany?: CspOperationsAuditEventCreateManyFacilityInputEnvelope;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;
}
