import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutAuditEventsInput } from './csp-operations-facility-create-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput } from './csp-operations-facility-create-or-connect-without-audit-events.input';
import { CspOperationsFacilityUpsertWithoutAuditEventsInput } from './csp-operations-facility-upsert-without-audit-events.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutAuditEventsInput } from './csp-operations-facility-update-to-one-with-where-without-audit-events.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutAuditEventsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutAuditEventsInput)
    create?: CspOperationsFacilityCreateWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutAuditEventsInput)
    upsert?: CspOperationsFacilityUpsertWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutAuditEventsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutAuditEventsInput;
}
