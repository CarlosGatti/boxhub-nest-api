import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateWithoutActorInput } from './csp-porter-assignment-event-create-without-actor.input';

@InputType()
export class CspPorterAssignmentEventCreateOrConnectWithoutActorInput {

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateWithoutActorInput)
    create!: CspPorterAssignmentEventCreateWithoutActorInput;
}
