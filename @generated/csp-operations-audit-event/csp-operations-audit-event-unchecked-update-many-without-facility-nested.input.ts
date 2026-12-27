import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateWithoutFacilityInput } from './csp-operations-audit-event-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateOrConnectWithoutFacilityInput } from './csp-operations-audit-event-create-or-connect-without-facility.input';
import { CspOperationsAuditEventUpsertWithWhereUniqueWithoutFacilityInput } from './csp-operations-audit-event-upsert-with-where-unique-without-facility.input';
import { CspOperationsAuditEventCreateManyFacilityInputEnvelope } from './csp-operations-audit-event-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { CspOperationsAuditEventUpdateWithWhereUniqueWithoutFacilityInput } from './csp-operations-audit-event-update-with-where-unique-without-facility.input';
import { CspOperationsAuditEventUpdateManyWithWhereWithoutFacilityInput } from './csp-operations-audit-event-update-many-with-where-without-facility.input';
import { CspOperationsAuditEventScalarWhereInput } from './csp-operations-audit-event-scalar-where.input';

@InputType()
export class CspOperationsAuditEventUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspOperationsAuditEventCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateWithoutFacilityInput)
    create?: Array<CspOperationsAuditEventCreateWithoutFacilityInput>;

    @Field(() => [CspOperationsAuditEventCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspOperationsAuditEventCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspOperationsAuditEventUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspOperationsAuditEventUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspOperationsAuditEventCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspOperationsAuditEventCreateManyFacilityInputEnvelope)
    createMany?: CspOperationsAuditEventCreateManyFacilityInputEnvelope;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspOperationsAuditEventUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspOperationsAuditEventUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspOperationsAuditEventUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereInput], {nullable:true})
    @Type(() => CspOperationsAuditEventScalarWhereInput)
    deleteMany?: Array<CspOperationsAuditEventScalarWhereInput>;
}
