import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateWithoutActorInput } from './csp-porter-assignment-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateOrConnectWithoutActorInput } from './csp-porter-assignment-event-create-or-connect-without-actor.input';
import { CspPorterAssignmentEventCreateManyActorInputEnvelope } from './csp-porter-assignment-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';

@InputType()
export class CspPorterAssignmentEventUncheckedCreateNestedManyWithoutActorInput {

    @Field(() => [CspPorterAssignmentEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateWithoutActorInput)
    create?: Array<CspPorterAssignmentEventCreateWithoutActorInput>;

    @Field(() => [CspPorterAssignmentEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspPorterAssignmentEventCreateOrConnectWithoutActorInput>;

    @Field(() => CspPorterAssignmentEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateManyActorInputEnvelope)
    createMany?: CspPorterAssignmentEventCreateManyActorInputEnvelope;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;
}
