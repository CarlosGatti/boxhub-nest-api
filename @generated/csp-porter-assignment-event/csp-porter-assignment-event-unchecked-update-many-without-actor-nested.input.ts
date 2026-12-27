import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateWithoutActorInput } from './csp-porter-assignment-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateOrConnectWithoutActorInput } from './csp-porter-assignment-event-create-or-connect-without-actor.input';
import { CspPorterAssignmentEventUpsertWithWhereUniqueWithoutActorInput } from './csp-porter-assignment-event-upsert-with-where-unique-without-actor.input';
import { CspPorterAssignmentEventCreateManyActorInputEnvelope } from './csp-porter-assignment-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { CspPorterAssignmentEventUpdateWithWhereUniqueWithoutActorInput } from './csp-porter-assignment-event-update-with-where-unique-without-actor.input';
import { CspPorterAssignmentEventUpdateManyWithWhereWithoutActorInput } from './csp-porter-assignment-event-update-many-with-where-without-actor.input';
import { CspPorterAssignmentEventScalarWhereInput } from './csp-porter-assignment-event-scalar-where.input';

@InputType()
export class CspPorterAssignmentEventUncheckedUpdateManyWithoutActorNestedInput {

    @Field(() => [CspPorterAssignmentEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateWithoutActorInput)
    create?: Array<CspPorterAssignmentEventCreateWithoutActorInput>;

    @Field(() => [CspPorterAssignmentEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspPorterAssignmentEventCreateOrConnectWithoutActorInput>;

    @Field(() => [CspPorterAssignmentEventUpsertWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpsertWithWhereUniqueWithoutActorInput)
    upsert?: Array<CspPorterAssignmentEventUpsertWithWhereUniqueWithoutActorInput>;

    @Field(() => CspPorterAssignmentEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateManyActorInputEnvelope)
    createMany?: CspPorterAssignmentEventCreateManyActorInputEnvelope;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventUpdateWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpdateWithWhereUniqueWithoutActorInput)
    update?: Array<CspPorterAssignmentEventUpdateWithWhereUniqueWithoutActorInput>;

    @Field(() => [CspPorterAssignmentEventUpdateManyWithWhereWithoutActorInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpdateManyWithWhereWithoutActorInput)
    updateMany?: Array<CspPorterAssignmentEventUpdateManyWithWhereWithoutActorInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentEventScalarWhereInput>;
}
