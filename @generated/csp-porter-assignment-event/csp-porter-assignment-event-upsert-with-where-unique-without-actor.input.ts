import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventUpdateWithoutActorInput } from './csp-porter-assignment-event-update-without-actor.input';
import { CspPorterAssignmentEventCreateWithoutActorInput } from './csp-porter-assignment-event-create-without-actor.input';

@InputType()
export class CspPorterAssignmentEventUpsertWithWhereUniqueWithoutActorInput {

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateWithoutActorInput)
    update!: CspPorterAssignmentEventUpdateWithoutActorInput;

    @Field(() => CspPorterAssignmentEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateWithoutActorInput)
    create!: CspPorterAssignmentEventCreateWithoutActorInput;
}
