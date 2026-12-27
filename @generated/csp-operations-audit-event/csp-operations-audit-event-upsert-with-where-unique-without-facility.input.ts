import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventUpdateWithoutFacilityInput } from './csp-operations-audit-event-update-without-facility.input';
import { CspOperationsAuditEventCreateWithoutFacilityInput } from './csp-operations-audit-event-create-without-facility.input';

@InputType()
export class CspOperationsAuditEventUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateWithoutFacilityInput)
    update!: CspOperationsAuditEventUpdateWithoutFacilityInput;

    @Field(() => CspOperationsAuditEventCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspOperationsAuditEventCreateWithoutFacilityInput)
    create!: CspOperationsAuditEventCreateWithoutFacilityInput;
}
