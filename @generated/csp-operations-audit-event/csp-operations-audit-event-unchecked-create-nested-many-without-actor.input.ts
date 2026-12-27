import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateWithoutActorInput } from './csp-operations-audit-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateOrConnectWithoutActorInput } from './csp-operations-audit-event-create-or-connect-without-actor.input';
import { CspOperationsAuditEventCreateManyActorInputEnvelope } from './csp-operations-audit-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';

@InputType()
export class CspOperationsAuditEventUncheckedCreateNestedManyWithoutActorInput {

    @Field(() => [CspOperationsAuditEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateWithoutActorInput)
    create?: Array<CspOperationsAuditEventCreateWithoutActorInput>;

    @Field(() => [CspOperationsAuditEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspOperationsAuditEventCreateOrConnectWithoutActorInput>;

    @Field(() => CspOperationsAuditEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspOperationsAuditEventCreateManyActorInputEnvelope)
    createMany?: CspOperationsAuditEventCreateManyActorInputEnvelope;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;
}
